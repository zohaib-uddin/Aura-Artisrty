import React, { useState } from 'react';

interface Logo3DProps {
  size?: 'sm' | 'md' | 'lg' | 'hero';
  showCaption?: boolean;
  onClick?: () => void;
  className?: string;
}

export const Logo3D: React.FC<Logo3DProps> = ({
  size = 'md',
  showCaption = true,
  onClick,
  className = ''
}) => {
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; color: string }[]>([]);

  const handleLogoClick = (e: React.MouseEvent) => {
    if (onClick) onClick();
    // Burst small particles on click
    const rect = e.currentTarget.getBoundingClientRect();
    const newParticles = Array.from({ length: 8 }).map((_, i) => ({
      id: Date.now() + i,
      x: (Math.random() - 0.5) * 60,
      y: (Math.random() - 0.5) * 60,
      color: ['#A855F7', '#EC4899', '#F59E0B', '#22C55E', '#7C3AED'][Math.floor(Math.random() * 5)]
    }));
    setParticles(newParticles);
    setTimeout(() => setParticles([]), 800);
  };

  const tileSizeMap = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
    hero: 'w-16 h-16'
  };

  const textScaleMap = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
    hero: 'text-3xl sm:text-4xl'
  };

  return (
    <div 
      onClick={handleLogoClick}
      className={`group relative inline-flex items-center gap-3 cursor-pointer select-none ${className}`}
      role="button"
      tabIndex={0}
      aria-label="Aura Artistry Home"
    >
      {/* 3D Videography Logo Tile */}
      <div className={`relative ${tileSizeMap[size]} rounded-xl bg-[#120A1E] border border-purple-500/30 flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:border-purple-400 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]`}>
        {/* Orbit Ring */}
        <div className="absolute inset-1 rounded-full border border-dashed border-purple-400/60 animate-orbit-slow" />
        
        {/* Secondary Orbit Accent */}
        <div className="absolute inset-2 rounded-full border border-pink-500/40 transform -rotate-45" />

        {/* Twinkling Star Spark Core */}
        <div className="relative z-10 animate-twinkle-spark">
          <svg className="w-1/2 h-1/2 text-amber-400 fill-current drop-shadow-[0_0_6px_#F59E0B]" viewBox="0 0 24 24">
            <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
          </svg>
        </div>

        {/* Ambient Glow */}
        <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Particle Burst Elements on Click */}
        {particles.map((p) => (
          <span
            key={p.id}
            className="absolute w-1.5 h-1.5 rounded-full animate-ping pointer-events-none"
            style={{
              backgroundColor: p.color,
              transform: `translate(${p.x}px, ${p.y}px)`,
            }}
          />
        ))}
      </div>

      {/* Brand Wordmark */}
      <div className="flex flex-col leading-none">
        <div className={`font-extrabold tracking-wider ${textScaleMap[size]} text-white flex items-center gap-1.5`}>
          <span>AURA</span>
          <span className="font-script font-bold italic aura-gradient-nebula tracking-normal text-[1.1em]">
            Artistry
          </span>
        </div>
        {showCaption && (
          <span className="font-mono-code text-[9px] tracking-[0.22em] text-purple-300/70 font-semibold uppercase mt-0.5">
            3D CINEMATIC STUDIO
          </span>
        )}
      </div>
    </div>
  );
};
