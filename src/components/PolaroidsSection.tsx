import React, { useState } from 'react';
import { POLAROID_CARDS } from '../data/auraData';
import { Sparkles, Dices, Layers } from 'lucide-react';

export const PolaroidsSection: React.FC = () => {
  const [cards, setCards] = useState(POLAROID_CARDS);
  const [isShuffling, setIsShuffling] = useState(false);

  const shuffleFormation = () => {
    setIsShuffling(true);
    setTimeout(() => {
      // Re-order and assign fresh random rotations
      const reordered = [...cards].sort(() => Math.random() - 0.5).map((c) => ({
        ...c,
        rotation: Math.floor(Math.random() * 12) - 6
      }));
      setCards(reordered);
      setIsShuffling(false);
    }, 400);
  };

  return (
    <section className="relative py-10 sm:py-16 md:py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-300 text-[10px] sm:text-xs font-mono-code mb-2.5">
            <Sparkles className="w-3 h-3 text-pink-400" />
            <span>3D CHARACTER RIGGING & VRM</span>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white">
            Anime, Furry & Game <span className="aura-gradient-sunset">3D Models</span>
          </h2>
          <p className="text-gray-400 max-w-xl text-xs sm:text-sm md:text-base mt-2">
            Hand-crafted high-poly character rigs, PhysBone fur dynamics, 52 ARKit facial blendshapes, and custom cel-shaded shaders.
          </p>
        </div>

        {/* Scramble Roulette Button */}
        <button
          onClick={shuffleFormation}
          disabled={isShuffling}
          className="w-full sm:w-auto justify-center aura-glass px-4 sm:px-5 py-2.5 rounded-full text-xs font-mono-code font-bold text-amber-300 hover:text-white border-amber-500/30 hover:border-amber-400 flex items-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-lg"
        >
          <Dices className={`w-4 h-4 text-amber-400 ${isShuffling ? 'animate-spin' : ''}`} />
          <span>SCRAMBLE ROULETTE</span>
        </button>
      </div>

      {/* Polaroid Scattered Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-6 pt-2 sm:pt-6">
        {cards.map((card, idx) => (
          <div
            key={card.id}
            className={`group relative aura-glass p-2.5 sm:p-3 rounded-2xl border-white/10 hover:border-purple-400/80 transition-all duration-500 cursor-pointer ${
              isShuffling ? 'scale-90 opacity-40 rotate-12' : ''
            }`}
            style={{
              transform: isShuffling ? undefined : `rotate(${card.rotation}deg)`,
            }}
          >
            {/* Rarity Tag Badge */}
            <div className="absolute top-4 right-4 z-20 px-1.5 py-0.5 rounded text-[9px] sm:text-[10px] font-mono-code font-bold bg-black/80 text-amber-300 border border-amber-500/40 shadow-md">
              {card.tag}
            </div>

            {/* Visual Canvas Area */}
            <div className={`w-full h-36 sm:h-56 rounded-xl bg-gradient-to-br ${card.gradient} flex flex-col items-center justify-center relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-300 border border-white/5`}>
              <div className="text-4xl sm:text-6xl mb-1 sm:mb-2 drop-shadow-[0_0_15px_rgba(255,255,255,0.5)] group-hover:scale-125 transition-transform duration-300">
                {card.icon}
              </div>

              {/* Grid Lines Pattern */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
            </div>

            {/* Monospace Caption Bar */}
            <div className="mt-2 sm:mt-3 px-0.5">
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono-code text-[9px] sm:text-[10px] text-purple-400 font-bold uppercase tracking-wider truncate">
                  {card.meta}
                </span>
                <Layers className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gray-400 shrink-0" />
              </div>
              <h3 className="font-bold text-xs sm:text-sm text-white group-hover:text-purple-300 transition-colors truncate">
                {card.title}
              </h3>
              <p className="text-[10px] sm:text-[11px] text-gray-400 line-clamp-2 mt-0.5">
                {card.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
