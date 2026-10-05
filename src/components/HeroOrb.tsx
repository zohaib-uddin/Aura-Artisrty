import React, { useState, useEffect } from 'react';

export const HeroOrb: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const offsetX = (e.clientX - innerWidth / 2) / (innerWidth / 2);
      const offsetY = (e.clientY - innerHeight / 2) / (innerHeight / 2);
      setMousePos({ x: offsetX * 12, y: offsetY * 12 });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      className="relative w-80 h-80 sm:w-[420px] sm:h-[420px] md:w-[540px] md:h-[540px] flex items-center justify-center select-none pointer-events-none"
      style={{
        transform: `translate3d(${mousePos.x}px, ${mousePos.y}px, 0)`,
        transition: 'transform 0.2s ease-out'
      }}
    >
      {/* Outer Atmospheric Halo Glow */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-600/40 via-pink-600/30 to-indigo-800/40 blur-3xl animate-pulse-glow" />

      {/* Outer Rotating Dashed Ring 1 */}
      <div className="absolute w-[125%] h-[125%] rounded-full border border-dashed border-purple-500/30 animate-[spin_30s_linear_infinite] flex items-center justify-center">
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-cyan-400 shadow-[0_0_15px_#06b6d4]" />
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-pink-500 shadow-[0_0_15px_#ec4899]" />
      </div>

      {/* Counter-Rotating Dotted Ring 2 */}
      <div className="absolute w-[110%] h-[110%] rounded-full border-2 border-dotted border-pink-500/35 animate-[spin_20s_linear_infinite_reverse] flex items-center justify-center">
        <div className="absolute top-1/2 -left-3 -translate-y-1/2 w-4 h-4 rounded-full bg-amber-400 shadow-[0_0_15px_#f59e0b]" />
        <div className="absolute top-1/2 -right-3 -translate-y-1/2 w-5 h-5 rounded-full bg-purple-400 shadow-[0_0_15px_#a855f7]" />
      </div>

      {/* Tilted Orbit Ring for Moon */}
      <div className="absolute inset-x-[-18%] inset-y-[25%] rounded-full border-2 border-purple-400/40 transform -rotate-25 scale-y-50 animate-orbit-slow">
        {/* Orbiting Golden Moon */}
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-gradient-to-tr from-amber-300 via-pink-400 to-purple-500 shadow-[0_0_20px_#F59E0B] flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-white animate-ping" />
        </div>
      </div>

      {/* Main Celestial Orb Body */}
      <div className="relative w-full h-full rounded-full bg-[radial-gradient(ellipse_at_top_left,rgba(236,72,153,0.95)_0%,rgba(124,58,237,0.9)_40%,rgba(18,10,30,0.99)_85%)] shadow-[0_0_100px_rgba(168,85,247,0.6),inset_0_-25px_60px_rgba(0,0,0,0.95)] overflow-hidden border border-purple-400/30 animate-float-slow">
        {/* Eclipse Rim Light Effect */}
        <div className="absolute inset-0 rounded-full border-2 border-purple-300/50 opacity-80 blur-[1px]" />

        {/* Internal Swirling Conic & Radial Light Rings */}
        <div className="absolute inset-0 opacity-50 bg-[radial-gradient(circle_at_70%_30%,rgba(245,158,11,0.6)_0%,transparent_50%)]" />
        <div className="absolute -inset-20 opacity-30 bg-[conic-gradient(from_0deg_at_50%_50%,#A855F7,#EC4899,#06B6D4,#7C3AED,#A855F7)] animate-[spin_15s_linear_infinite]" />
        
        {/* Concentric Inner Energy Waves */}
        <div className="absolute inset-6 rounded-full border border-pink-400/30 animate-[spin_25s_linear_infinite_reverse]" />
        <div className="absolute inset-16 rounded-full border border-cyan-400/25 animate-[spin_35s_linear_infinite]" />
      </div>
    </div>
  );
};

