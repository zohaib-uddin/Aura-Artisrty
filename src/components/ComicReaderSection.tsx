import React, { useState } from 'react';
import { COMIC_PANELS } from '../data/auraData';
import { BookOpen, Sparkles, ChevronLeft, ChevronRight, ArrowRight, Eye } from 'lucide-react';

interface ComicReaderProps {
  onCommissionComic: () => void;
}

export const ComicReaderSection: React.FC<ComicReaderProps> = ({ onCommissionComic }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activePanelIndex, setActivePanelIndex] = useState(0);
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isOpen) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -20;
    setMouseTilt({ x, y });
  };

  const currentPanel = COMIC_PANELS[activePanelIndex];

  return (
    <section className="relative py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono-code mb-2">
          <BookOpen className="w-3.5 h-3.5 text-amber-400" />
          <span>INTERACTIVE STORYTELLING</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
          Interactive <span className="aura-gradient-gold">3D Motion Comic Reader</span>
        </h2>
        <p className="text-gray-400 text-sm sm:text-base mt-2">
          Click the glowing comic cover below to open the reader and flip through neon 3D panel preview pages.
        </p>
      </div>

      {/* Main Comic Book Container */}
      <div className="max-w-4xl mx-auto">
        {!isOpen ? (
          /* Closed Book Cover with 3D Mouse Tilt */
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setMouseTilt({ x: 0, y: 0 })}
            onClick={() => setIsOpen(true)}
            className="group relative cursor-pointer aura-glass p-8 rounded-3xl border-purple-500/40 hover:border-pink-500/80 transition-all duration-300 flex flex-col items-center justify-center min-h-[420px] text-center overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
            style={{
              transform: `perspective(1000px) rotateX(${mouseTilt.y}deg) rotateY(${mouseTilt.x}deg)`
            }}
          >
            {/* Glowing Cover Background Effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/40 via-pink-900/30 to-amber-900/40 group-hover:opacity-100 opacity-60 transition-opacity" />

            {/* Glowing Book Spine & Cover Content */}
            <div className="relative z-10 flex flex-col items-center gap-4">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600 flex items-center justify-center shadow-[0_0_30px_#F59E0B] group-hover:scale-110 transition-transform">
                <BookOpen className="w-10 h-10 text-white" />
              </div>

              <span className="font-mono-code text-xs text-amber-300 tracking-widest uppercase font-bold px-3 py-1 bg-black/60 rounded-full border border-amber-500/40">
                AURA ORIGINALS • ISSUE #01
              </span>

              <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-wide">
                Aura Artistry: <span className="aura-gradient-gold">The Journey</span>
              </h3>

              <p className="max-w-md text-sm text-gray-300">
                A cinematic story of cosmic light, digital dimensions, and avatar ascension.
              </p>

              <button className="mt-4 px-6 py-3 rounded-full bg-amber-400 text-black font-bold text-sm flex items-center gap-2 hover:bg-amber-300 transition-colors shadow-lg">
                <Eye className="w-4 h-4" />
                <span>OPEN MOTION COMIC</span>
              </button>
            </div>
          </div>
        ) : (
          /* Opened Reader Interface */
          <div className="aura-glass p-6 sm:p-8 rounded-3xl border-purple-500/50 shadow-2xl animate-in zoom-in-95 duration-300">
            {/* Reader Header Bar */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-amber-400 animate-ping" />
                <span className="font-mono-code text-xs text-purple-300 font-bold uppercase">
                  PAGE {activePanelIndex + 1} OF {COMIC_PANELS.length}
                </span>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-xs text-gray-300 font-mono-code transition-colors"
              >
                CLOSE READER
              </button>
            </div>

            {/* Panel Viewer Display */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              {/* Comic Panel Artwork Image */}
              <div className="relative rounded-2xl overflow-hidden border border-purple-500/30 group shadow-2xl">
                <img
                  src={currentPanel.image}
                  alt={currentPanel.title}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="font-mono-code text-[10px] text-amber-300 uppercase bg-black/60 px-2 py-0.5 rounded border border-amber-500/30">
                    PANEL #{currentPanel.panelNumber}
                  </span>
                </div>
              </div>

              {/* Story Caption & Panel Controls */}
              <div className="flex flex-col justify-between h-full py-2">
                <div>
                  <h4 className="text-2xl font-bold text-white mb-3">
                    {currentPanel.title}
                  </h4>
                  <p className="text-gray-300 text-sm leading-relaxed mb-6 font-medium bg-black/40 p-4 rounded-xl border border-white/5">
                    "{currentPanel.caption}"
                  </p>
                </div>

                {/* Panel Navigation Arrows */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <button
                    onClick={() => setActivePanelIndex((prev) => Math.max(0, prev - 1))}
                    disabled={activePanelIndex === 0}
                    className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:pointer-events-none text-xs font-mono-code text-white flex items-center gap-1 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>PREV PANEL</span>
                  </button>

                  <div className="flex gap-1.5">
                    {COMIC_PANELS.map((_, i) => (
                      <span
                        key={i}
                        className={`w-2.5 h-2.5 rounded-full transition-all ${
                          i === activePanelIndex ? 'bg-amber-400 w-6' : 'bg-white/20'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    onClick={() => setActivePanelIndex((prev) => Math.min(COMIC_PANELS.length - 1, prev + 1))}
                    disabled={activePanelIndex === COMIC_PANELS.length - 1}
                    className="px-4 py-2 rounded-full bg-purple-600 hover:bg-purple-500 disabled:opacity-30 disabled:pointer-events-none text-xs font-mono-code text-white flex items-center gap-1 transition-colors"
                  >
                    <span>NEXT PANEL</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Commission Custom Comic Banner */}
        <div className="mt-8 aura-glass p-6 rounded-2xl border-pink-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-pink-500/20 border border-pink-500/40 flex items-center justify-center text-pink-300 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">
                Want a custom 3D Motion Comic for your lore or VTuber debut?
              </h4>
              <p className="text-xs text-gray-400 mt-0.5">
                We craft custom panel art, speech bubbles, neon lighting, and interactive WebGL pages.
              </p>
            </div>
          </div>

          <button
            onClick={onCommissionComic}
            className="aura-btn-primary px-5 py-2.5 rounded-full text-xs font-bold text-white shrink-0 flex items-center gap-2 shadow-lg"
          >
            <span>Commission Custom Comic</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
