import React from 'react';

// ─── Image Imports ─────────────────────────────────────────────────────────────
import project01 from '../assets/portfolio/project-01.png';
import project02 from '../assets/portfolio/project-02.avif';
import project03 from '../assets/portfolio/project-03.jpg';
import project04 from '../assets/portfolio/project-04.jpg';
import project05 from '../assets/portfolio/project-05.png';
import project06 from '../assets/portfolio/project-06.avif';
import project07 from '../assets/portfolio/project-07.jfif';
import project08 from '../assets/portfolio/project-08.jpg';
import project09 from '../assets/portfolio/project-09.webp';
import project10 from '../assets/portfolio/project-10.png';
import project11 from '../assets/portfolio/project-11.avif';
import project12 from '../assets/portfolio/project-12.jpg';
import project13 from '../assets/portfolio/project-13.jpg';
import project14 from '../assets/portfolio/project-14.webp';
import project15 from '../assets/portfolio/project-15.webp';
import project16 from '../assets/portfolio/project-16.webp';
import project17 from '../assets/portfolio/project-17.jpg';
import project18 from '../assets/portfolio/project-18.png';
import project19 from '../assets/portfolio/project-19.png';
import project20 from '../assets/portfolio/project-20.webp';
import project21 from '../assets/portfolio/project-21.png';
import project22 from '../assets/portfolio/project-22.jpg';
import project23 from '../assets/portfolio/project-23.jpg';
import project24 from '../assets/portfolio/project-24.jpg';
import project25 from '../assets/portfolio/project-25.jpg';
import project26 from '../assets/portfolio/project-26.jpg';

const PORTFOLIO_IMAGES: string[] = [
  project01, project02, project03, project04, project05,
  project06, project07, project08, project09, project10,
  project11, project12, project13, project14, project15,
  project16, project17, project18, project19, project20,
  project21, project22, project23, project24, project25,
  project26,
];

// ─── Styles: ONE-SHOT shake (no infinite loop) + natural image sizing ──────────
const PORTFOLIO_STYLES = `

  /* ── One-shot shake: runs exactly ONCE on hover, stops after ── */
  @keyframes aura-shake-once {
    0%   { transform: translateX(0)    rotate(0deg);   }
    12%  { transform: translateX(-7px) rotate(-2deg);  }
    25%  { transform: translateX(7px)  rotate(2deg);   }
    37%  { transform: translateX(-5px) rotate(-1.2deg);}
    50%  { transform: translateX(5px)  rotate(1.2deg); }
    62%  { transform: translateX(-3px) rotate(-0.5deg);}
    75%  { transform: translateX(3px)  rotate(0.5deg); }
    87%  { transform: translateX(-1px) rotate(0deg);   }
    100% { transform: translateX(0)    rotate(0deg);   }
  }

  /* ── Card base ── */
  .aura-pf-card {
    display: inline-block;          /* shrink-wrap to image's natural size */
    border-radius: 12px;
    overflow: hidden;
    cursor: default;
    line-height: 0;                 /* remove ghost space below img */
    transition: filter 0.25s ease;
    will-change: transform, filter;
  }

  /* ── Hover: fire animation ONCE (no "infinite") ── */
  .aura-pf-card:hover {
    animation: aura-shake-once 0.5s cubic-bezier(.36,.07,.19,.97) both;
    filter: brightness(1.18) contrast(1.12) saturate(1.25);
    z-index: 10;
  }

  /* ── Image: natural dimensions, no forced crop ── */
  .aura-pf-card img {
    display: block;
    max-width: 100%;               /* never exceed column width */
    height: auto;                  /* preserve original aspect ratio */
    object-fit: contain;           /* show full image, no cropping */
    pointer-events: none;          /* hover stays on parent card div */
    user-select: none;
    -webkit-user-select: none;
    -webkit-user-drag: none;
    -webkit-touch-callout: none;
    transition: filter 0.25s ease;
  }

  /* ── Masonry-style columns using CSS columns (natural height flow) ── */
  .aura-pf-masonry {
    column-count: 2;
    column-gap: 12px;
  }

  @media (min-width: 640px)  { .aura-pf-masonry { column-count: 3; column-gap: 14px; } }
  @media (min-width: 768px)  { .aura-pf-masonry { column-count: 4; column-gap: 16px; } }
  @media (min-width: 1280px) { .aura-pf-masonry { column-count: 5; column-gap: 16px; } }

  /* Each card must not break across columns */
  .aura-pf-card {
    break-inside: avoid;
    margin-bottom: 12px;
  }

  @media (min-width: 640px) { .aura-pf-card { margin-bottom: 14px; } }
  @media (min-width: 768px) { .aura-pf-card { margin-bottom: 16px; } }
`;

export const PortfolioSection: React.FC = () => {
  return (
    <section className="relative py-10 sm:py-16 md:py-24 px-4 sm:px-6 max-w-7xl mx-auto z-10">

      {/* Inject styles once */}
      <style>{PORTFOLIO_STYLES}</style>

      {/* Ambient background glow */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-purple-600/8 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-600/8 blur-[150px] pointer-events-none rounded-full" />

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-14">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-300 text-[10px] sm:text-xs font-mono-code mb-3 shadow-lg">
          <span>✦</span>
          <span>OUR LATEST PORTFOLIO</span>
        </div>

        <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight mb-3">
          Our Latest{' '}
          <span className="aura-gradient-nebula">Projects</span>
        </h2>

        <p className="text-gray-400 text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
          Real production deliverables — WebGL 3D sites, VTuber avatars, NFT drops,
          stream HUDs, mobile apps, and brand identity systems.
        </p>
      </div>

      {/* ── Masonry Grid — natural image sizes, no forced crop ──────────── */}
      <div className="aura-pf-masonry">
        {PORTFOLIO_IMAGES.map((src, index) => (
          <div
            key={index}
            className="aura-pf-card aura-protected-wrap"
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
          >
            <img
              src={src}
              alt={`Aura Artistry Project ${index + 1}`}
              draggable={false}
              loading={index < 8 ? 'eager' : 'lazy'}
              // ✅ No fixed height — image decides its own height
              // ✅ max-width:100% via CSS — fits column, keeps ratio
            />
          </div>
        ))}
      </div>

     {/* ── Bottom CTA Strip ─────────────────────────────────────────────── */}
<div className="mt-12 flex flex-col items-center gap-4">

  {/* Divider line with diamond */}
  <div className="flex items-center gap-3 w-full max-w-xs">
    <span className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-700/60 to-transparent" />
    <span className="text-pink-500 text-xs">◆</span>
    <span className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-700/60 to-transparent" />
  </div>

  {/* Main line */}
  <p className="text-center text-sm text-gray-400 leading-relaxed max-w-xl">
    A glimpse of our work —{' '}
    <span className="text-white font-bold">12k+ projects delivered</span>{' '}
    across 30+ countries. What you see here is just the beginning.
  </p>

  {/* CTA Button */}
  <a
    href="#contact-combo-section"
    className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1c0a2e] border border-purple-700/50 hover:border-pink-500/70 text-xs font-mono-code font-bold text-gray-300 hover:text-white transition-all duration-300 hover:shadow-[0_0_20px_rgba(236,72,153,0.2)] hover:-translate-y-0.5"
  >
    <span>Want Your Project Next?</span>
    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
  </a>

</div>
    </section>
  );
};